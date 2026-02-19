
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
let v2 = 2098;
FuzzerInjectionPoint(7);
v2++;
FuzzerInjectionPoint(8);
let v5 = -4294967295;
FuzzerInjectionPoint(9);
v5--;
FuzzerInjectionPoint(10);
function f7(a8) {
FuzzerInjectionPoint(11);
    const v17 = {

        set a(a10) {
FuzzerInjectionPoint(13);
            super[a10] = a10;
FuzzerInjectionPoint(14);
        },

        maxByteLength: v2,

        toString(a12, a13) {
FuzzerInjectionPoint(17);
            return a13;
FuzzerInjectionPoint(18);
        },

        f: a8,

        [v5](a15) {
FuzzerInjectionPoint(21);
        },

        get b() {
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    function f18() {
FuzzerInjectionPoint(26);
        return C1;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f19(a20) {
FuzzerInjectionPoint(29);
        f19.length = f19;
FuzzerInjectionPoint(30);
        let v21 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(31);
        try { v21.grow(f18); } catch (e) {}
FuzzerInjectionPoint(32);
        a20 = a8;
FuzzerInjectionPoint(33);
        return f0;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    Object.defineProperty(v17, 65536, { enumerable: true, get: f18, set: f19 });
FuzzerInjectionPoint(36);
    v17.f = v17;
FuzzerInjectionPoint(37);
    class C23 {

    }
FuzzerInjectionPoint(39);
    const v25 = Date.bind();
FuzzerInjectionPoint(40);
    try { v25.call(Date); } catch (e) {}
FuzzerInjectionPoint(41);
    v17[65536] = v17;
FuzzerInjectionPoint(42);
    try { Map.groupBy(8n, Map); } catch (e) {}
FuzzerInjectionPoint(43);
    const v29 = new Map();
FuzzerInjectionPoint(44);
    [v29];
FuzzerInjectionPoint(45);
    return v17;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f7(v5);
FuzzerInjectionPoint(48);
f7(C1);
FuzzerInjectionPoint(49);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(50);
f7();