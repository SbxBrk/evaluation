
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    v1.pop();
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        return v1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = {};
FuzzerInjectionPoint(8);
    class C8 {

        static {
FuzzerInjectionPoint(10);
            function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(11);
                try {
FuzzerInjectionPoint(12);
                    a11[9] /= f3;
FuzzerInjectionPoint(13);
                } catch(e15) {
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
                return 256n;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f10(13n, 256n, v7);
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    return f0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();