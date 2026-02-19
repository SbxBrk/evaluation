
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Map();

function f3() {

}

class C4 extends f3 {

}

new C4();

function f7(a8) {

}

const v12 = new Uint32Array();

function f14() {

    return v12;

}

let v15 = undefined;

[v15,f14,...BigInt64Array] = f14();

const v17 = new f3();

v17.constructor();

function F19(a21, a22) {

    if (!new.target) { throw 'must be called with new'; }

    a22 & a22;

    const v24 = a21?.constructor;

    let v25;

    try { v25 = new v24(); } catch (e) {}

    const v26 = v25?.constructor;

    try { new v26(); } catch (e) {}

    this.f = v2;

    Object.defineProperty(C4, "h", { configurable: true, enumerable: true, set: f7 });

    Math.f = Math;

    let v29;

    try { v29 = Math.trunc(v12); } catch (e) {}

    Number.isNaN(v29);

    -4 === -4;

    -4 != -4;

    let v35 = BigInt64Array << -4;

    v35--;

}

new F19();

let v39 = new WebAssembly.Memory({ initial: 5, maximum: 29786, address: 'i32' });

v39.type();