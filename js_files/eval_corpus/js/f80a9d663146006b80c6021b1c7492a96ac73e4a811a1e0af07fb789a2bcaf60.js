
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F8(a10, a11) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v12 = {};
FuzzerInjectionPoint(4);
    const v13 = {};
FuzzerInjectionPoint(5);
    v13.h = a11;
FuzzerInjectionPoint(6);
    v13.f = this;
FuzzerInjectionPoint(7);
    const v14 = {};
FuzzerInjectionPoint(8);
    v14.h = a11;
FuzzerInjectionPoint(9);
    v14.f = this;
FuzzerInjectionPoint(10);
    v14.e = a11;
FuzzerInjectionPoint(11);
    const v15 = {};
FuzzerInjectionPoint(12);
    v15.h = a11;
FuzzerInjectionPoint(13);
    v15.f = this;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = new Date();
FuzzerInjectionPoint(16);
const v18 = v17.getUTCHours();
FuzzerInjectionPoint(17);
function f19() {
FuzzerInjectionPoint(18);
    const v22 = new Int8Array(5);
FuzzerInjectionPoint(19);
    const v23 = v22[3];
FuzzerInjectionPoint(20);
    v23.b = v23;
FuzzerInjectionPoint(21);
    const v24 = v23 >= v18;
FuzzerInjectionPoint(22);
    v24 ? v23 : v18;
FuzzerInjectionPoint(23);
    const v30 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(24);
    new BigUint64Array(v30);
FuzzerInjectionPoint(25);
    ("minor")[4];
FuzzerInjectionPoint(26);
    v17["toUTCString"]();
FuzzerInjectionPoint(27);
    const t24 = 1570;
FuzzerInjectionPoint(28);
    t24.b = 65536;
FuzzerInjectionPoint(29);
    Date();
FuzzerInjectionPoint(30);
    const t28 = 1570;
FuzzerInjectionPoint(31);
    t28.f = v24;
FuzzerInjectionPoint(32);
    Reflect.construct(Int32Array, [5,65536,-40722], f19);
FuzzerInjectionPoint(33);
    Math.hypot(-40722);
FuzzerInjectionPoint(34);
    Math.acosh(-40722);
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f19();
FuzzerInjectionPoint(37);
f19();
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(39);
f19();
FuzzerInjectionPoint(40);