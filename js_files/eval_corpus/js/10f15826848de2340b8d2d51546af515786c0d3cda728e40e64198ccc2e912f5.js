
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3.0,4.0,2.2250738585072014e-308,0.480926143448109,0.48409031263804414,0.0,151189.246468744];
FuzzerInjectionPoint(2);
function F2() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new F2();
FuzzerInjectionPoint(6);
JSON.toJSON = v0;
FuzzerInjectionPoint(7);
JSON.parse(JSON.stringify(JSON, v4, 1967440026));
FuzzerInjectionPoint(8);