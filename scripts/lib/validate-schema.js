'use strict';

function valueType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function deepEqual(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function resolvePointer(root, ref) {
  if (typeof ref !== 'string' || !ref.startsWith('#/')) {
    throw new Error(`Unsupported $ref: ${String(ref)}`);
  }
  return ref
    .slice(2)
    .split('/')
    .reduce((node, rawPart) => {
      const part = rawPart.replace(/~1/g, '/').replace(/~0/g, '~');
      if (node === null || typeof node !== 'object' || !(part in node)) {
        throw new Error(`Unresolvable $ref: ${ref}`);
      }
      return node[part];
    }, root);
}

function validate(value, schema, root, path) {
  const errors = [];
  const rootSchema = root || schema;
  const location = path || '$';

  if (schema.$ref) {
    return validate(value, resolvePointer(rootSchema, schema.$ref), rootSchema, location);
  }

  if (Object.prototype.hasOwnProperty.call(schema, 'const') && !deepEqual(value, schema.const)) {
    errors.push(`${location}: must equal ${JSON.stringify(schema.const)}`);
  }

  if (Array.isArray(schema.enum) && !schema.enum.some((choice) => deepEqual(value, choice))) {
    errors.push(`${location}: must be one of ${schema.enum.map((item) => JSON.stringify(item)).join(', ')}`);
  }

  if (schema.type !== undefined) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const actual = valueType(value);
    const matches = allowed.some((candidate) => {
      if (candidate === 'integer') return Number.isInteger(value);
      if (candidate === 'number') return actual === 'number';
      return candidate === actual;
    });
    if (!matches) {
      errors.push(`${location}: expected ${allowed.join(' or ')}, got ${actual}`);
      return errors;
    }
  }

  if (typeof value === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      errors.push(`${location}: string is shorter than ${schema.minLength} characters`);
    }
    if (schema.maxLength !== undefined && value.length > schema.maxLength) {
      errors.push(`${location}: string is longer than ${schema.maxLength} characters`);
    }
    if (schema.pattern !== undefined && !new RegExp(schema.pattern).test(value)) {
      errors.push(`${location}: string does not match ${schema.pattern}`);
    }
  }

  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      errors.push(`${location}: array has fewer than ${schema.minItems} items`);
    }
    if (schema.maxItems !== undefined && value.length > schema.maxItems) {
      errors.push(`${location}: array has more than ${schema.maxItems} items`);
    }
    if (schema.uniqueItems === true) {
      const seen = new Set();
      value.forEach((item, index) => {
        const key = JSON.stringify(item);
        if (seen.has(key)) errors.push(`${location}[${index}]: duplicate array item`);
        seen.add(key);
      });
    }
    if (schema.items !== undefined) {
      value.forEach((item, index) => {
        errors.push(...validate(item, schema.items, rootSchema, `${location}[${index}]`));
      });
    }
  }

  if (valueType(value) === 'object') {
    const properties = schema.properties || {};
    if (Array.isArray(schema.required)) {
      schema.required.forEach((key) => {
        if (!Object.prototype.hasOwnProperty.call(value, key)) {
          errors.push(`${location}: missing required property "${key}"`);
        }
      });
    }
    Object.keys(properties).forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        errors.push(...validate(value[key], properties[key], rootSchema, `${location}.${key}`));
      }
    });
    if (schema.additionalProperties === false) {
      Object.keys(value).forEach((key) => {
        if (!Object.prototype.hasOwnProperty.call(properties, key)) {
          errors.push(`${location}: unexpected property "${key}"`);
        }
      });
    }
  }

  return errors;
}

module.exports = { validate, valueType, deepEqual };
