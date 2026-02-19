
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        const v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        function f10(a11, a12) {
FuzzerInjectionPoint(5);
            function F13(a15, a16, a17) {
FuzzerInjectionPoint(6);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
                function f18(a19) {
FuzzerInjectionPoint(8);
                    return v9;
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                a17.toString = f18;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v20 = new F13(v9, F13, a2);
FuzzerInjectionPoint(13);
            new F13(v20, v20, v9);
FuzzerInjectionPoint(14);
            return Uint16Array;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        v9.valueOf = f10;
FuzzerInjectionPoint(17);
        for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(18);
            v22 * v9;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        return a2;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    try { f5(); } catch (e) {}
FuzzerInjectionPoint(23);
    return f1;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v25 = f1();
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(28);
f1(v25);
FuzzerInjectionPoint(29);