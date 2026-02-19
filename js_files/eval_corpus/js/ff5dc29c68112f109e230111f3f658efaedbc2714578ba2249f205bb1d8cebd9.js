
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9.598580582464476e+307,2.1563907330579113,-1.0,1.7976931348623157e+308,-Infinity,-2.220446049250313e-16,-512.2904592475705];

function f1(a2, a3) {

}

v0[Symbol.toPrimitive] = f1;

[-1.0];

function f9(a10, a11, a12) {

    Object.defineProperty(this, "onmessage", { writable: true, configurable: true, value: 7 });

    function f14(a15) {

    }

    this.onmessage = f14;

}

try { f9(); } catch (e) {}

const v19 = [v0];

new Worker(f9, { arguments: v19, type: "function" });