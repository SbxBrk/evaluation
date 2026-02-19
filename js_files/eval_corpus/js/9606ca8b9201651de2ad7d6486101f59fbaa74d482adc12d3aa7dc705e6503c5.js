
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -65536;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        with ({}) {
FuzzerInjectionPoint(5);
            v0 = a5;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v7 = f4(228);
FuzzerInjectionPoint(10);
    f4(Infinity);
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);