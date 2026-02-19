
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a5 >> a5;
FuzzerInjectionPoint(4);
    this.f = a5;
FuzzerInjectionPoint(5);
    this.h = 512;
FuzzerInjectionPoint(6);
    this.f = -1024;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F3.length;
FuzzerInjectionPoint(9);
new F3(512);
FuzzerInjectionPoint(10);
const v9 = new F3(-2098883518);
FuzzerInjectionPoint(11);
v9.f;
FuzzerInjectionPoint(12);
new F3(-1024);
FuzzerInjectionPoint(13);
255 | 255;
FuzzerInjectionPoint(14);
const v15 = new Float64Array(255);
FuzzerInjectionPoint(15);
1000 / 1000;
FuzzerInjectionPoint(16);
new BigInt64Array(1000);
FuzzerInjectionPoint(17);
new BigInt64Array(10);
FuzzerInjectionPoint(18);
const v24 = Array();
FuzzerInjectionPoint(19);
function f25(a26, a27) {
FuzzerInjectionPoint(20);
    try { a26.map(v15); } catch (e) {}
FuzzerInjectionPoint(21);
    const v31 = {

        arguments: v24,

        set e(a30) {
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v31.e = v31;
FuzzerInjectionPoint(27);
    return v31;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v32 = f25(v24, v24);
FuzzerInjectionPoint(30);
v32.arguments = v32;
FuzzerInjectionPoint(31);
f25();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f25);
FuzzerInjectionPoint(33);
f25();
FuzzerInjectionPoint(34);
gc();