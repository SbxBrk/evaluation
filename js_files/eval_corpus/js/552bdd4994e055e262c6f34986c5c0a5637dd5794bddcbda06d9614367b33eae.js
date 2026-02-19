
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        a5.prototype;
FuzzerInjectionPoint(4);
        function f9() {
FuzzerInjectionPoint(5);
            const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
            for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
                v10[v11] * v10;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return f9;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        try { f9.toString(); } catch (e) {}
FuzzerInjectionPoint(12);
        f9();
FuzzerInjectionPoint(13);
        const v16 = { ...f4 };
FuzzerInjectionPoint(14);
        return a1;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    try { f4(f0); } catch (e) {}
FuzzerInjectionPoint(17);
    function f18(a19) {
FuzzerInjectionPoint(18);
        return a19;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f18(a3);
FuzzerInjectionPoint(21);
    function f22(a23) {
FuzzerInjectionPoint(22);
        return a1;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    Uint16Array.toString = f22;
FuzzerInjectionPoint(25);
    return f0;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v24 = f0(f0, f0, f0);
FuzzerInjectionPoint(28);
f0(v24, f0, v24);
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);