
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
                    const v17 = { 536870912: "1000" };
FuzzerInjectionPoint(10);
                    return "1000";
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                Object.defineProperty(v12, "constructor", { writable: true, configurable: true, value: f13 });
FuzzerInjectionPoint(13);
                const t12 = v12.constructor;
FuzzerInjectionPoint(14);
                t12();
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            new F8("-5");
FuzzerInjectionPoint(17);
            const v21 = v5[v6];
FuzzerInjectionPoint(18);
            function f22(a23, a24) {
FuzzerInjectionPoint(19);
                return f0;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            v5 != v21;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        return f4;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f4.toString = f4;
FuzzerInjectionPoint(26);
    const v26 = f4.toString(a1, f0, f4, a1, a1);
FuzzerInjectionPoint(27);
    f4();
FuzzerInjectionPoint(28);
    const v28 = {};
FuzzerInjectionPoint(29);
    function f29() {
FuzzerInjectionPoint(30);
        return v26;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    function f30(a31) {
FuzzerInjectionPoint(33);
        return a31;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    Object.defineProperty(v28, "h", { configurable: true, enumerable: true, get: f29, set: f30 });
FuzzerInjectionPoint(36);
    return f0;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
const v32 = f0();
FuzzerInjectionPoint(39);
const v33 = f0(v32, f0, v32);
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(41);
f0(v33, v32, v32);
FuzzerInjectionPoint(42);