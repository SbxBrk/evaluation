
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(4096);
FuzzerInjectionPoint(2);
v2[2330];
FuzzerInjectionPoint(3);
Int16Array[21] = Int16Array;
FuzzerInjectionPoint(4);
const v7 = `
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        function f9() {
FuzzerInjectionPoint(7);
            function f12(a13) {
FuzzerInjectionPoint(8);
                this.console.groupEnd();
FuzzerInjectionPoint(9);
                return a13;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f12();
FuzzerInjectionPoint(12);
            5429 + 5429;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f9();
FuzzerInjectionPoint(15);
        f9();
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(17);
        f9();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f8();
FuzzerInjectionPoint(20);
    class C24 extends Set {

    }
FuzzerInjectionPoint(22);
`;
FuzzerInjectionPoint(23);
eval(v7);