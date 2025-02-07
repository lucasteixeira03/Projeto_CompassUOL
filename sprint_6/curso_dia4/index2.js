import GetCustomer from "./scenarioss/Get-Customer";
import {group, sleep} from 'k6';

export default () => {
    group('Endpoint Get Customer - Controller Customer - OnionArchitecture.Api', () => {
        GetCustomer();
    });

    sleep(1);
};
