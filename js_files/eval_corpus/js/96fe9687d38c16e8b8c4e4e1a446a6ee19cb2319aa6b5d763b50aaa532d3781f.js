
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}

new BigUint64Array(1000);
FuzzerInjectionPoint(5);
new Set();

[-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];

function F11(a13, a14) {

    if (!new.target) { throw 'must be called with new'; }

}
FuzzerInjectionPoint(10);
class C15 {

}

class C16 extends C15 {

}
FuzzerInjectionPoint(14);
const v17 = {};

const v20 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(16);
const v22 = new WeakSet();
FuzzerInjectionPoint(17);
[WeakSet,v22];
FuzzerInjectionPoint(18);
Array(Array);
FuzzerInjectionPoint(19);
function F27(a29, a30) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
    this.f = a29;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
new F27(v20, v20);
FuzzerInjectionPoint(24);
const v32 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(30);
v32.exports;
FuzzerInjectionPoint(31);
gc();