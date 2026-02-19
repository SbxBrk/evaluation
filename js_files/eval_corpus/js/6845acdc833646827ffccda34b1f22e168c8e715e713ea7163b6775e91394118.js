
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
JSON.stringify(v2, [Infinity,1000.0,-997.36945870996,31912.744156542816,388814.7845805213,3.661727352743814e+307,-5.0,0.5921061467989669], "valueOf");
FuzzerInjectionPoint(6);