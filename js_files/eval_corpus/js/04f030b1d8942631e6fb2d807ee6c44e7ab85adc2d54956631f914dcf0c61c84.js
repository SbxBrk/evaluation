
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v8 = { ...f4 };
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = [-1.392745069758693e+308,-856.8267485272028,-1e-15,-5.0,1000000.0,-1000000.0,-1000000.0,Infinity,399.47045524582063,-1000000.0];
FuzzerInjectionPoint(7);
    function f10(a11, a12) {
FuzzerInjectionPoint(8);
        function f13() {
FuzzerInjectionPoint(9);
            for (const v14 of v9) {
FuzzerInjectionPoint(10);
                return f13;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f13();
FuzzerInjectionPoint(14);
        return a12;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f10();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v17 = f0(f0, f0, f0);
FuzzerInjectionPoint(19);
f0(v17, v17, f0);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);