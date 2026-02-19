
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
let v2 = -2.2250738585072014e-308;
FuzzerInjectionPoint(3);
v2--;
FuzzerInjectionPoint(4);
function F4(a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    a9 ?? a9;
FuzzerInjectionPoint(9);
    const v12 = a10 ?? a10;
FuzzerInjectionPoint(10);
    v12 ?? v12;
FuzzerInjectionPoint(11);
    const v14 = a9 ?? a9;
FuzzerInjectionPoint(12);
    const v15 = v14 ?? v14;
FuzzerInjectionPoint(13);
    v15 ?? v15;
FuzzerInjectionPoint(14);
    v14 ?? v14;
FuzzerInjectionPoint(15);
    const v20 = {

        d: v2,

        set e(a19) {
FuzzerInjectionPoint(18);
            super[F4] = a9;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    v20.d = v20;
FuzzerInjectionPoint(22);
    v20.b = v20;
FuzzerInjectionPoint(23);
    const v21 = v20.constructor;
FuzzerInjectionPoint(24);
    try { v21.hasOwn(13, v0); } catch (e) {}
FuzzerInjectionPoint(25);
    let v23;
FuzzerInjectionPoint(26);
    try { v23 = v21.preventExtensions(a10); } catch (e) {}
FuzzerInjectionPoint(27);
    v23 ?? v23;
FuzzerInjectionPoint(28);
    let v25;
FuzzerInjectionPoint(29);
    try { v25 = new v21(v20); } catch (e) {}
FuzzerInjectionPoint(30);
    try { v25.valueOf(); } catch (e) {}
FuzzerInjectionPoint(31);
    v25.e;
FuzzerInjectionPoint(32);
    const v28 = v25.d;
FuzzerInjectionPoint(33);
    v28 & v28;
FuzzerInjectionPoint(34);
    v28 << v28;
FuzzerInjectionPoint(35);
    return v20;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f8();
FuzzerInjectionPoint(38);
f8(v0, v0);
FuzzerInjectionPoint(39);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(40);
f8();