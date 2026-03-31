import { TemplateArchiveProcessor } from '@accordproject/template-engine';
import { Template } from '@accordproject/cicero-core';

const TEMPLATE_PATH = './template/latedeliveryandpenalty-typescript';

async function run(): Promise<void> {
    // Load template
    const template = await Template.fromDirectory(TEMPLATE_PATH);

    // Create processor
    const processor = new TemplateArchiveProcessor(template);

    // Template data
    const data = {
        $class: "io.clause.latedeliveryandpenalty@0.1.0.TemplateModel",
        forceMajeure: true,
        penaltyDuration: {
            $class: "org.accordproject.time@0.3.0.Duration",
            amount: 2,
            unit: "days"
        },
        penaltyPercentage: 10.5,
        capPercentage: 55,
        termination: {
            $class: "org.accordproject.time@0.3.0.Duration",
            amount: 15,
            unit: "days"
        },
        fractionalPart: "days",
        clauseId: "123",
        $identifier: "123"
    };

    // Import request JSON
    const request = require('./template/latedeliveryandpenalty-typescript/request.json');

    // Execute logic
    const response = await processor.trigger(data, request);

    console.log("===== RESPONSE =====");
    console.log(JSON.stringify(response, null, 2));
}

run();