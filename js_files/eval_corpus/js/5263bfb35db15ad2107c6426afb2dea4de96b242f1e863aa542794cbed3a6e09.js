
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        return 127;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    C2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(8);
    const t7 = "name";
FuzzerInjectionPoint(9);
    t7[C2] **= v1;
FuzzerInjectionPoint(10);
}