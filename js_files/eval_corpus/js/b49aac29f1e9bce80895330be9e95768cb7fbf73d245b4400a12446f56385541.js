
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Array(Array);
FuzzerInjectionPoint(3);
    Object.defineProperty(v2, 94, { writable: true, configurable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(4);
    v2.fill();
FuzzerInjectionPoint(5);
    JSON.stringify([-4294967295,-4294967295,v2,f0]);
FuzzerInjectionPoint(6);
    return -4294967295;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);