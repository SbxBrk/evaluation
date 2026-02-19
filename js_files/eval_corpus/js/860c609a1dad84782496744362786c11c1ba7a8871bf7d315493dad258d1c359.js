
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a1 ?? a1;
FuzzerInjectionPoint(3);
    a3 ?? a3;
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        a7.prototype;
FuzzerInjectionPoint(6);
        function f11() {
FuzzerInjectionPoint(7);
            const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
            for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(9);
                function F15(a17, a18) {
FuzzerInjectionPoint(10);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
                    const t10 = a17.split.constructor;
FuzzerInjectionPoint(12);
                    t10();
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
                new F15("-5");
FuzzerInjectionPoint(15);
                const v23 = v12[v13];
FuzzerInjectionPoint(16);
                v23 & v23;
FuzzerInjectionPoint(17);
                function f25(a26, a27) {
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
                v12 != v23;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            return f11;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        try { f11.toString(a7); } catch (e) {}
FuzzerInjectionPoint(24);
        f11();
FuzzerInjectionPoint(25);
        return { ...f6 };
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    const v33 = 5.0 <= 5.0;
FuzzerInjectionPoint(28);
    function f34(a35, a36, a37) {
FuzzerInjectionPoint(29);
        const v38 = { [v33]: v33 };
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    let v39;
FuzzerInjectionPoint(32);
    try { v39 = f6(f0); } catch (e) {}
FuzzerInjectionPoint(33);
    v39.h = v39;
FuzzerInjectionPoint(34);
    function f42(a43) {
FuzzerInjectionPoint(35);
        const t34 = { a: -4294967295 };
FuzzerInjectionPoint(36);
        t34.b = Uint8Array;
FuzzerInjectionPoint(37);
        return a1;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    const v45 = f42();
FuzzerInjectionPoint(40);
    v45 ?? v45;
FuzzerInjectionPoint(41);
    function f48(a49) {
FuzzerInjectionPoint(42);
        return a49;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    Uint16Array.toString = f48;
FuzzerInjectionPoint(45);
    return f0;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f0();
FuzzerInjectionPoint(48);
const v51 = f0();
FuzzerInjectionPoint(49);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(50);
f0(f0, v51, f0);
FuzzerInjectionPoint(51);