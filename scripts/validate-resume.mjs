// Validates src/data/resume.json against the hosted resume schema (a local copy lives next to it).
// `memberships` and `work[].location` are used by the site but are not part of that schema, so they are allowed here.
import {readFileSync} from 'node:fs';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const read = p => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const schema = read('../src/data/resume-schema.json');
const resume = read('../src/data/resume.json');

schema.properties.memberships = {type: 'array'};
schema.properties.work.items.properties.location = {type: 'string'};
const ajv = new Ajv({allErrors: true, strict: false});
addFormats(ajv);

if (!ajv.validate(schema, resume)) {
    console.error('resume.json is invalid:');
    for (const e of ajv.errors) console.error(`  ${e.instancePath || '/'} ${e.message}`);
    process.exit(1);
}
console.log('resume.json is valid');
