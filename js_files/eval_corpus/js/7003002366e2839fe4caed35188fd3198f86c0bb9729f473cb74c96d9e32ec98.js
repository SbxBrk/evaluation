
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    eval(a2);
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    } catch(e6) {
FuzzerInjectionPoint(5);
        class C7 {

        }
FuzzerInjectionPoint(7);
        return C7;
FuzzerInjectionPoint(8);
    } finally {
FuzzerInjectionPoint(9);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(10);
            return f8;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    let v12 = 0;
FuzzerInjectionPoint(14);
    do {
FuzzerInjectionPoint(15);
        v12++;
FuzzerInjectionPoint(16);
    } while ((() => {
FuzzerInjectionPoint(17);
            const v14 = v12 < 8;
FuzzerInjectionPoint(18);
            v14 - v14;
FuzzerInjectionPoint(19);
            return v14;
FuzzerInjectionPoint(20);
        })())
FuzzerInjectionPoint(21);
    return v12;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(26);
f1();