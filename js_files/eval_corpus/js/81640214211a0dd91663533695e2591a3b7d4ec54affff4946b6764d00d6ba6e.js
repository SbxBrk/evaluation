
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();

function f2() {

    return WeakMap;

}

class C3 {

    static [f2] = WeakMap;

    [WeakMap] = WeakMap;

    static #n(a5, a6) {

        a5.__proto__ = this;

        a6 / this;

        return this;

    }

    2642;

    static #h = WeakMap;

    static #a;

    static #b = WeakMap;

    static #d = WeakMap;

    static [v1];

    static #c = WeakMap;

}

new C3();

new C3();

new C3();

new Uint32Array(0);

new Uint8Array(1024);

new Uint8Array(1096);

[-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];

function F27(a29, a30, a31, a32) {

    if (!new.target) { throw 'must be called with new'; }

}

new F27();

new F27();

[-4.0,-1.9691844809217436,-565163.093940106,-2.9989045980373614,4.936037532136982,1.0,-2.2250738585072014e-308,0.0,0.8591029216975701];

[-5.0,-Infinity];

[0.5486792002855498,1.7976931348623157e+308,657.3916255411386,-1e-15,-851190.2197245682,1000000.0];

function f38() {

    let v40 = -663532.7850352083 << -663532.7850352083;

    try { gc(gc); } catch (e) {}

    function f44(a45, a46, a47) {

        const v52 = new ArrayBuffer(473, { maxByteLength: 2147483649 });

        const v54 = new Int8Array(v52);

        v54.set(Int8Array);

        for (let v58 = 0; v58 < 5; v58++) {

            const v60 = this.console;

            v60.profile(v60);

            v58--;

        }

        return f44;

    }

    new Worker(f44, { type: "function" });

    eval("");

    v40--;

    const v70 = {};

    v70.e = v40;

    try { v70.n(v40); } catch (e) {}

    return -663532.7850352083;

}

f38.prototype;

f38();

f38();