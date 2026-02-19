
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65536,38374,-9223372036854775808,-59472,10000,128,-65537,5,-1024];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    class C6 {

    }
FuzzerInjectionPoint(5);
    const v8 = `bigint${Math}b${C6}boolean`;
FuzzerInjectionPoint(6);
    function f9(a10, a11) {
FuzzerInjectionPoint(7);
        return a10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v12 = f9();
FuzzerInjectionPoint(10);
    class C14 {

        e = f9;

    }
FuzzerInjectionPoint(13);
    function f15(a16, a17, a18, a19) {
FuzzerInjectionPoint(14);
        return Math;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v20 = {

        __proto__: v0,

        [-1e-15]: C6,

        h: v12,

        ...v8,

        a: new.target,

    };
FuzzerInjectionPoint(23);
    v20.defineProperty = f15;
FuzzerInjectionPoint(24);
    return v0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f2();
FuzzerInjectionPoint(27);
const v22 = f2(-1e-15, v0, -1e-15);
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(29);
f2(f2, v22, -1e-15);