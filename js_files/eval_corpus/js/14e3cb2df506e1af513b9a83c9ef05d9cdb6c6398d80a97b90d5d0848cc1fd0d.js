
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2.0,-1.7794834611976834e+308,0.9345744806927783,422.27398002486643,-1000000000000.0,-1000000000.0,-1000000.0];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return "-4096";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, Symbol.toPrimitive, { configurable: true, value: f2 });
FuzzerInjectionPoint(6);
("-54217").localeCompare(v1, 1.7976931348623157e+308);
FuzzerInjectionPoint(7);