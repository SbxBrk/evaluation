
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -252189765n;
FuzzerInjectionPoint(2);
const v6 = [6n,v0,27888,v0,v0];
FuzzerInjectionPoint(3);
const v8 = [v6,27888,-4294967295,v6,[-1204272429,-4294967295,6n]];
FuzzerInjectionPoint(4);
class C9 {

    static m(a11, a12, a13, a14) {
FuzzerInjectionPoint(6);
        let v15;
FuzzerInjectionPoint(7);
        try { v15 = a12(a11, -4294967295, -4096n); } catch (e) {}
FuzzerInjectionPoint(8);
        const v16 = super[v15];
FuzzerInjectionPoint(9);
        [a13] = a12;
FuzzerInjectionPoint(10);
        v8[v16];
FuzzerInjectionPoint(11);
        -1204272429 ^ this;
FuzzerInjectionPoint(12);
        return ++v0;
FuzzerInjectionPoint(13);
    }

    static #d = v0;

    [6n] = 6n;

    static [-1204272429] = 6n;

}
FuzzerInjectionPoint(18);
new C9();
FuzzerInjectionPoint(19);
new C9();
FuzzerInjectionPoint(20);
const v22 = new C9();
FuzzerInjectionPoint(21);
const v29 = new SharedArrayBuffer(4, { maxByteLength: 3679757271 });
FuzzerInjectionPoint(22);
const v31 = new Uint16Array(v29);
FuzzerInjectionPoint(23);
function f36(a37) {
FuzzerInjectionPoint(24);
    const v40 = {

        ["4"](a39) {
FuzzerInjectionPoint(26);
        },

    };
FuzzerInjectionPoint(28);
    v40.f = v40;
FuzzerInjectionPoint(29);
    Object.defineProperty(v22, "g", { writable: true, configurable: true, enumerable: true, value: [1000.0,-1000.0] });
FuzzerInjectionPoint(30);
    let v42;
FuzzerInjectionPoint(31);
    try { v42 = v31.filter(1000, ...v29, -4294967295); } catch (e) {}
FuzzerInjectionPoint(32);
    const t31 = "string";
FuzzerInjectionPoint(33);
    delete t31[8];
FuzzerInjectionPoint(34);
    function F44(a46, a47) {
FuzzerInjectionPoint(35);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
        this.g = v42;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    new F44(1000, -4294967295);
FuzzerInjectionPoint(39);
    new F44(4, 4);
FuzzerInjectionPoint(40);
    new F44(-4294967295, 4);
FuzzerInjectionPoint(41);
    const v52 = Symbol.iterator;
FuzzerInjectionPoint(42);
    const v54 = {

        [v52]() {
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    %OptimizeFunctionOnNextCall(f36);
FuzzerInjectionPoint(47);
    function f55(a56, a57, a58) {
FuzzerInjectionPoint(48);
        const v61 = new Int16Array(4973);
FuzzerInjectionPoint(49);
        function f62() {
FuzzerInjectionPoint(50);
            return f62;
FuzzerInjectionPoint(51);
        }
FuzzerInjectionPoint(52);
        this.WebAssembly.instantiate(v61).then(f62, f62);
FuzzerInjectionPoint(53);
        return this;
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    const v67 = f55();
FuzzerInjectionPoint(56);
    const v68 = f55(f55, f55, v67);
FuzzerInjectionPoint(57);
    f55(v68, v68, v67);
FuzzerInjectionPoint(58);
    class C70 {

        #n(a72, a73) {
FuzzerInjectionPoint(60);
        }

    }
FuzzerInjectionPoint(62);
    const t61 = -4294967295;
FuzzerInjectionPoint(63);
    t61[65536] = BigUint64Array;
FuzzerInjectionPoint(64);
    return 4;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
f36(f36);
FuzzerInjectionPoint(67);
f36();
FuzzerInjectionPoint(68);
f36(-4294967295);