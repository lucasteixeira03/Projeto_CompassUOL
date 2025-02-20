export const testConfig = {
    environment: {
        hml: {
            url: 'http://localhost:3000'
        },

        dev: {
            url: "http://localhost:3333"
        }
    },
    options: {
        
        carga: {
            setupTimeout: '4000s',
            thresholds: {
                http_req_duration: ['p(95)<1000'],
                http_req_failed: ['rate<0.01'],
                checks: ['rate>0.95']
                
            },
            stages: [
                {duration: '30s', target: 30},
                {duration: '30s', target: 50},
                {duration: '30s', target: 80},
                {duration: '30s', target: 30},
                
            ]
        },

        estresse: {
            setupTimeout: '4000s',
            teardownTimeout: '4000s',
            thresholds: {
                http_req_duration: ['p(95)<1000'],
                http_req_failed: ['rate<0.01'],
                checks: ['rate>0.95']
            },
            stages: [
                {duration: '1m', target: 50},
                {duration: '1m', target: 100},
                {duration: '1m', target: 0},
            ]
        },

        pico: {
            setupTimeout: '4000s',
            teardownTimeout: '4000s',
            thresholds: {
                http_req_duration: ['p(95)<1000'],
                http_req_failed: ['rate<0.01'],
                checks: ['rate>0.95']
            },
            stages: [
                {duration: '20s', target: 50},
                {duration: '30s', target: 200},
                {duration: '20s', target: 0},
                
            ]
        },

        resistencia: {
            setupTimeout: '4000s',
            teardownTimeout: '4000s',
            thresholds: {
                http_req_duration: ['p(95)<1000'],
                http_req_failed: ['rate<0.01'],
                checks: ['rate>0.95']
            },
            stages: [
                {duration: '20s', target: 30},
                {duration: '6m', target: 50},
                {duration: '40s', target: 0},
            ]
        },

        smokeThresholds: {
            vus: 2,
            duration: '10s',
            thresholds: {
                http_req_duration: ['p(95)<1000'],
                http_req_failed: ['rate<0.01'],
                checks: ['rate>0.95']
            }

        },
        
    }
}