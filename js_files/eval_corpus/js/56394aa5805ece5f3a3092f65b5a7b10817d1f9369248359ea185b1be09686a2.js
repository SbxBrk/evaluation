
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;

const t0 = this.Float16Array;

const v5 = new t0();

v5.__proto__ = Uint32Array;

class C6 {

}

function f7() {

    return v1.from(v5);

}

Reflect[Symbol.toPrimitive] = f7;

try { Reflect.defineProperty(C6, Reflect); } catch (e) {}