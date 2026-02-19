
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    const v5 = a1 ?? a1;
FuzzerInjectionPoint(4);
    v5 ?? v5;
FuzzerInjectionPoint(5);
    const v7 = a3 ?? a3;
FuzzerInjectionPoint(6);
    v7 ?? v7;
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        a11 ?? a11;
FuzzerInjectionPoint(9);
        function f14() {
FuzzerInjectionPoint(10);
            const v15 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
            for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(12);
                function F18(a20, a21) {
FuzzerInjectionPoint(13);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
                    try { a20(f14, v16); } catch (e) {}
FuzzerInjectionPoint(15);
                    a20.length = a20;
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
                new F18("-5");
FuzzerInjectionPoint(18);
                v15[v16];
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            return v15;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        const v25 = f14.toString();
FuzzerInjectionPoint(23);
        try { v25.search(a10); } catch (e) {}
FuzzerInjectionPoint(24);
        f14();
FuzzerInjectionPoint(25);
        return v5;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return f9(f0);
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0(f0, f0, f0);
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);