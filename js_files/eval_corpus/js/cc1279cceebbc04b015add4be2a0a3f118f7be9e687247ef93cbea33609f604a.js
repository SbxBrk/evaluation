
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(4, { maxByteLength: 3679757271 });
FuzzerInjectionPoint(2);
const v8 = new Uint16Array(v6);
FuzzerInjectionPoint(3);
function f13(a14) {
FuzzerInjectionPoint(4);
    const v17 = {

        ["4"](a16) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v17.f = v17;
FuzzerInjectionPoint(9);
    const v18 = [1000.0,-1000.0];
FuzzerInjectionPoint(10);
    Object.defineProperty(v18, "g", { writable: true, configurable: true, enumerable: true, value: v18 });
FuzzerInjectionPoint(11);
    let v19;
FuzzerInjectionPoint(12);
    try { v19 = v8.filter(1000, ...v6, -4294967295); } catch (e) {}
FuzzerInjectionPoint(13);
    const t12 = "string";
FuzzerInjectionPoint(14);
    delete t12[8];
FuzzerInjectionPoint(15);
    function F21(a23, a24) {
FuzzerInjectionPoint(16);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
        this.g = v19;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    new F21(1000, -4294967295);
FuzzerInjectionPoint(20);
    new F21(4, 4);
FuzzerInjectionPoint(21);
    new F21(-4294967295, 4);
FuzzerInjectionPoint(22);
    const v29 = Symbol.iterator;
FuzzerInjectionPoint(23);
    const v31 = {

        [v29]() {
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
    %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(28);
    class C32 {

        #n(a34, a35) {
FuzzerInjectionPoint(30);
        }

    }
FuzzerInjectionPoint(32);
    const t31 = -4294967295;
FuzzerInjectionPoint(33);
    t31[65536] = BigUint64Array;
FuzzerInjectionPoint(34);
    return 4;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f13(f13);
FuzzerInjectionPoint(37);
f13();
FuzzerInjectionPoint(38);
f13(-4294967295);