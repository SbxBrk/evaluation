
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 419.3893268141735;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Set[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
const v8 = new ArrayBuffer();
FuzzerInjectionPoint(6);
v8.transfer(Set);
FuzzerInjectionPoint(7);