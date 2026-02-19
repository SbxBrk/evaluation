
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
[-149037183];
FuzzerInjectionPoint(3);
const v2 = [2050773698,-4294967296,6,3,-716370108,-9007199254740992];
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    return { __proto__: v2, ...10 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f10() {
FuzzerInjectionPoint(8);
    const v11 = {

        apply: f4,

        call: f10,

        construct: f4,

        deleteProperty: f10,

        get: f10,

        isExtensible: f4,

    };
FuzzerInjectionPoint(16);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(17);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(18);
        const v14 = v13 >> v13;
FuzzerInjectionPoint(19);
        v14 << v14;
FuzzerInjectionPoint(20);
        class C16 extends Uint8ClampedArray {

            static h;

        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f10();
FuzzerInjectionPoint(26);
f10();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(28);
f10();