
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(160);
FuzzerInjectionPoint(2);
const v5 = new BigUint64Array(2098);
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(16);
FuzzerInjectionPoint(4);
const v13 = new BigUint64Array();
FuzzerInjectionPoint(5);
class C14 {

}
FuzzerInjectionPoint(7);
v13.__proto__ = C14;
FuzzerInjectionPoint(8);
function f16(a17) {
FuzzerInjectionPoint(9);
    const v34 = {

        set a(a19) {
FuzzerInjectionPoint(11);
            super[a19] = a19;
FuzzerInjectionPoint(12);
        },

        maxByteLength: 2098,

        toString(a21, a22) {
FuzzerInjectionPoint(15);
            return Uint8Array;
FuzzerInjectionPoint(16);
        },

        f: a17,

        [-4294967295](a24) {
FuzzerInjectionPoint(19);
            [2.2250738585072014e-308,[-65359,4,65535,7]];
FuzzerInjectionPoint(20);
            v8.slice(("268435456").repeat(408));

        },

        get b() {
FuzzerInjectionPoint(23);
            let v33;
FuzzerInjectionPoint(24);
            try { v33 = v5.forEach(f16); } catch (e) {}
FuzzerInjectionPoint(25);
            const t2 = 11n;
FuzzerInjectionPoint(26);
            t2[4] = v33;
FuzzerInjectionPoint(27);
            return v8;
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    function f35() {
FuzzerInjectionPoint(31);
        return BigUint64Array;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    function f36(a37) {

        f36.length = f36;

        let v39 = new WebAssembly.Memory({ initial: 6, address: 'i32' });

        const v40 = v39.constructor;
FuzzerInjectionPoint(37);
        try { new v40(Symbol); } catch (e) {}
FuzzerInjectionPoint(38);
        a37 = a17;
FuzzerInjectionPoint(39);
    }

    Object.defineProperty(v34, 65536, { enumerable: true, get: f35, set: f36 });
FuzzerInjectionPoint(41);
    v34.f = v34;
FuzzerInjectionPoint(42);
    const v42 = {};
FuzzerInjectionPoint(43);
    class C43 {

    }

    Date.bind();
FuzzerInjectionPoint(46);
    v34[65536] = v34;
FuzzerInjectionPoint(47);
    const v47 = new Map();
FuzzerInjectionPoint(48);
    const v48 = [v47,Map,v47];
FuzzerInjectionPoint(49);
    2 || [v48,v48,Map,v48,v48];
FuzzerInjectionPoint(50);
    return v34;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f16(-4294967295);

f16();
FuzzerInjectionPoint(54);
%OptimizeFunctionOnNextCall(f16);

f16();