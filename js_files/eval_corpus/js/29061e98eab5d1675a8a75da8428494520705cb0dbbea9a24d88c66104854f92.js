
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float32Array(153);

try { new Float64Array(Float32Array, Float64Array, Float64Array); } catch (e) {}

let v7;

try { v7 = Uint8Array.from(Float64Array); } catch (e) {}

("e").fontsize(153);

function F11(a13, a14) {

    if (!new.target) { throw 'must be called with new'; }

    const v15 = this?.constructor;

    try { new v15(v7, this); } catch (e) {}

    a13.toString();

    a14 + a14;

    this.isPrototypeOf(this, a13, a14, Uint8Array);

    const v20 = a14 - a14;

    v20 * v20;

    this.b = Float64Array;

    this.f = Uint8Array;

}

new F11("e");

const v23 = new F11("e", "undefined");

v23.b = v23;

const v24 = new F11("undefined", 1000);

v24.h = v24;

153 > 153;

Float32Array--;