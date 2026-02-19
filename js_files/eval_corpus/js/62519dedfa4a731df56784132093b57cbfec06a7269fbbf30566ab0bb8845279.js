
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /((\xed\xa0\x80))\x02/usi;
FuzzerInjectionPoint(2);
const v1 = /T(\xed\xb0\x80)\x01/vgy;
FuzzerInjectionPoint(3);
Object.defineProperty(v1, 2147483647, { writable: true, configurable: true, value: v0 });
FuzzerInjectionPoint(4);
v1[-7] = v0;
FuzzerInjectionPoint(5);
JSON.parse(JSON.stringify(v1, [-7,-240651780,2147483647,9007199254740990]));
FuzzerInjectionPoint(6);