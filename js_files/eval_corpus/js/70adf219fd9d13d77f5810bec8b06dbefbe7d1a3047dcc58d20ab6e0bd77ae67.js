
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        class C5 {

        }
FuzzerInjectionPoint(5);
        class C6 extends C5 {

        }
FuzzerInjectionPoint(7);
        return 128 ** (C6 >> C6);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f1(f1());
FuzzerInjectionPoint(10);
    ("HJm").startsWith("HJm");
FuzzerInjectionPoint(11);
    Math.sign(Math);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f0();
FuzzerInjectionPoint(15);
t13();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();