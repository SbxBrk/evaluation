
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
            function F8(a10, a11) {
FuzzerInjectionPoint(6);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
                const v12 = a10.split;
FuzzerInjectionPoint(8);
                function f13(a14, a15) {
FuzzerInjectionPoint(9);
                    const v16 = {};
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                Object.defineProperty(v12, "constructor", { writable: true, configurable: true, value: f13 });
FuzzerInjectionPoint(12);
                const v17 = v12.constructor;
FuzzerInjectionPoint(13);
                v17(v17, v17, f13);
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            new F8("-5");
FuzzerInjectionPoint(16);
            v5[v6];
FuzzerInjectionPoint(17);
            function f21(a22, a23) {
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        return a1;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f4.toString = f4;
FuzzerInjectionPoint(23);
    const v24 = f4.toString(a1, f0);
FuzzerInjectionPoint(24);
    f4();
FuzzerInjectionPoint(25);
    const v27 = {

        get f() {
FuzzerInjectionPoint(27);
            return v24;
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f0();
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(34);
f0();