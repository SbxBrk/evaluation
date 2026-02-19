
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array(6);
FuzzerInjectionPoint(2);
let v5 = 255;
FuzzerInjectionPoint(3);
const v6 = v5--;
FuzzerInjectionPoint(4);
new Int16Array();
FuzzerInjectionPoint(5);
class C10 {

    static get c() {
FuzzerInjectionPoint(7);
        let v11 = this;
FuzzerInjectionPoint(8);
        ++v11;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
C10.__defineSetter__;
FuzzerInjectionPoint(12);
const v14 = new C10();
FuzzerInjectionPoint(13);
v14?.constructor;
FuzzerInjectionPoint(14);
new C10();
FuzzerInjectionPoint(15);
new C10();
FuzzerInjectionPoint(16);
function f19(a20) {
FuzzerInjectionPoint(17);
    const v23 = {

        3: a20,

        [255](a22) {
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    v23[255];
FuzzerInjectionPoint(23);
    v23[255] = v23;
FuzzerInjectionPoint(24);
    const v27 = new Int8Array(255, 255, a20);
FuzzerInjectionPoint(25);
    v27[32];
FuzzerInjectionPoint(26);
    v27.join(a20);
FuzzerInjectionPoint(27);
    const t24 = "function";
FuzzerInjectionPoint(28);
    t24[268435439] = WeakMap;
FuzzerInjectionPoint(29);
    return f19;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f19.length = f19;
FuzzerInjectionPoint(32);
f19();
FuzzerInjectionPoint(33);
const v32 = f19(f19);
FuzzerInjectionPoint(34);
function f33(a34, a35) {
FuzzerInjectionPoint(35);
    const v37 = constructor();
FuzzerInjectionPoint(36);
    const v38 = v37?.AsyncDisposableStack;
FuzzerInjectionPoint(37);
    let v39;
FuzzerInjectionPoint(38);
    try { v39 = new v38(); } catch (e) {}
FuzzerInjectionPoint(39);
    try { v39.use(v37); } catch (e) {}
FuzzerInjectionPoint(40);
    for (let v41 = 0; v41 < 5; v41++) {
FuzzerInjectionPoint(41);
        const v43 = "p" + v41;
FuzzerInjectionPoint(42);
        try { v43.trimLeft(); } catch (e) {}
FuzzerInjectionPoint(43);
        constructor[v43] = v41;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f33(255, v6);
FuzzerInjectionPoint(47);
f33(f19, 255);
FuzzerInjectionPoint(48);
%OptimizeFunctionOnNextCall(f33);
FuzzerInjectionPoint(49);
f33();
FuzzerInjectionPoint(50);
%OptimizeFunctionOnNextCall(f19);
FuzzerInjectionPoint(51);
const v48 = f19(v32);
FuzzerInjectionPoint(52);
v48.f = v48;