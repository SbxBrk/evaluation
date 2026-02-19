
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const t3 = ([0.8196287500056288,603092.7390796721,0.5500706486862159,382.64924247350154,340.6918341177204]).__proto__;
FuzzerInjectionPoint(5);
t3[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(6);
JSON.stringify([1000.0,-5.0,-1.0,0.8844000676993781,1000000000.0]);
FuzzerInjectionPoint(7);