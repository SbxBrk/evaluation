
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.0,4.0,-2.220446049250313e-16,-1000.0,2.2250738585072014e-308,2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        const v4 = v3 | v3;
FuzzerInjectionPoint(6);
        function f5(a6) {
FuzzerInjectionPoint(7);
            return a6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        class C7 extends f5 {

            [v0] = v4;

        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    function f8(a9) {
FuzzerInjectionPoint(14);
        const v10 = { __proto__: v2 };
FuzzerInjectionPoint(15);
        return a9;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v13 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(18);
    v13[0] = v13;
FuzzerInjectionPoint(19);
    const v14 = [2050773698,-4294967296,6,3,-716370108,-9007199254740992];
FuzzerInjectionPoint(20);
    const v15 = { __proto__: v14 };
FuzzerInjectionPoint(21);
    v13[0] = v13;
FuzzerInjectionPoint(22);
    return v13;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(27);
f1();