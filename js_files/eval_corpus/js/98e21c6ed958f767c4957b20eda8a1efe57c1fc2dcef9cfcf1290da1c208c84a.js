
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(5);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        function f9() {
FuzzerInjectionPoint(7);
            const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
            for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(9);
                function F13(a15, a16) {
FuzzerInjectionPoint(10);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
                    Object.defineProperty(a15.split, "constructor", { writable: true, configurable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                new F13("-5");
FuzzerInjectionPoint(14);
                const v20 = { maxByteLength: 2018 };
FuzzerInjectionPoint(15);
                const v21 = [5.0,-1e-15,-297.3708276272198,4.0,0.5256854238630876,-1000000000000.0,NaN,-1.7976931348623157e+308];
FuzzerInjectionPoint(16);
                const v22 = { __proto__: v21 };
FuzzerInjectionPoint(17);
                v10 != v11;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            return f9;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        Object.defineProperty(f9, "toString", { writable: true, enumerable: true, value: f9 });
FuzzerInjectionPoint(22);
        f9.toString(f9, a4);
FuzzerInjectionPoint(23);
        f9();
FuzzerInjectionPoint(24);
        return a8;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    try { f5(); } catch (e) {}
FuzzerInjectionPoint(27);
    return a2;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v27 = f1();
FuzzerInjectionPoint(30);
const v28 = f1();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(32);
f1(f0, v28, v27);
FuzzerInjectionPoint(33);