
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f9() {
FuzzerInjectionPoint(2);
    {
FuzzerInjectionPoint(3);
        const v17 = new Set();
FuzzerInjectionPoint(4);
        function f18() {
FuzzerInjectionPoint(5);
            for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(6);
                Uint8Array[v21];
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            let [v23] = v17;
FuzzerInjectionPoint(9);
            return 4.0;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
        function f26(a27, a28) {
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(f18);
FuzzerInjectionPoint(14);
            f18();
FuzzerInjectionPoint(15);
            return 292;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        v25.toString = f26;
FuzzerInjectionPoint(18);
        class C30 extends Set {

            [v25] = v25;

        }
FuzzerInjectionPoint(21);
        eval();
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f9();
FuzzerInjectionPoint(25);
f9();