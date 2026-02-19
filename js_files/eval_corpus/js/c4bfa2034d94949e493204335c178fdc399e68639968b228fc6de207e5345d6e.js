
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
[536870887,-2147483648];
FuzzerInjectionPoint(5);
[-2147483649,-41180,-9007199254740991,8,127,-14];
FuzzerInjectionPoint(6);
[11087,-1073741824,704125391,54801674,9];
FuzzerInjectionPoint(7);
let v12;
FuzzerInjectionPoint(8);
try { v12 = Math.sign(Math); } catch (e) {}
FuzzerInjectionPoint(9);
function f14() {
FuzzerInjectionPoint(10);
    let v15 = 0;
FuzzerInjectionPoint(11);
    v15++;
FuzzerInjectionPoint(12);
    class C19 {

    }
FuzzerInjectionPoint(14);
    const v22 = new BigInt64Array(128);
FuzzerInjectionPoint(15);
    const v23 = v22[7];
FuzzerInjectionPoint(16);
    function f24(a25, a26) {
FuzzerInjectionPoint(17);
        v23.toString(a25);
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v28 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(20);
    v28[1] = v12;
FuzzerInjectionPoint(21);
    return f14;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f14();
FuzzerInjectionPoint(24);
f14();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(26);
f14();