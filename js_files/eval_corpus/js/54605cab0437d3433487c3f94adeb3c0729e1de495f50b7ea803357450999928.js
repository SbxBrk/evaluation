
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return { 200: a1 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    let v6 = !a5;
FuzzerInjectionPoint(6);
    -(v6++);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new Uint8Array(255);
FuzzerInjectionPoint(9);
const v14 = -256n >> -256n;
FuzzerInjectionPoint(10);
v14 ^ v14;
FuzzerInjectionPoint(11);
const v16 = /abc?/musg;
FuzzerInjectionPoint(12);
const v17 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(13);
function f18(a19, a20) {
FuzzerInjectionPoint(14);
    a19.flags;
FuzzerInjectionPoint(15);
    const v24 = {

        105: a19,

        p(a23) {
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    const v25 = v24[105];
FuzzerInjectionPoint(21);
    const v26 = !v25;
FuzzerInjectionPoint(22);
    v26 && v26;
FuzzerInjectionPoint(23);
    v25.constructor;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f18(v16);
FuzzerInjectionPoint(26);
f18(v16);
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(28);
f18(v17);