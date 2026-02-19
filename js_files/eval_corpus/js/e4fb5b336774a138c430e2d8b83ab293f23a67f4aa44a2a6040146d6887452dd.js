
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        const t2 = "name";
FuzzerInjectionPoint(4);
        t2[Int16Array] **= Uint8ClampedArray;
FuzzerInjectionPoint(5);
        const v4 = [52039,554392456];
FuzzerInjectionPoint(6);
        function f5() {
FuzzerInjectionPoint(7);
            return v4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    } catch(e6) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);