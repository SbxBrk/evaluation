
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [3,2147483648,1073741824,8471,-579631482,12,10,0,-5];
FuzzerInjectionPoint(3);
    Object.defineProperty(v1, 9007199254740990, { writable: true, configurable: true, value: v1 });
FuzzerInjectionPoint(4);
    9007199254740990n in v1;
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);