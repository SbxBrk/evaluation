
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {

    if (!new.target) { throw 'must be called with new'; }

    a5 + a5;

    this.d = 1449137348;

    this.h = 65536;

    this.c = a5;

}

new F3(9223372036854775807);

const v8 = new F3(F3);

const v9 = new F3(v8);

const v10 = v9?.constructor;

try { new v10(65536); } catch (e) {}

const v14 = new Int16Array(64);

v14[32];

BigInt64Array.name;

new BigInt64Array(16);

116 - 116;

const v23 = new Int8Array(116);

v23[108];

497 & 497;

const v28 = new Uint8ClampedArray(497);

const v31 = new Int8Array(9);

1555 >> 1555;

new BigUint64Array(1555);

class C36 {

    static 4096 = Int8Array;

    static set f(a38) {

        v31.buffer;

        v28 instanceof BigUint64Array;

    }

    get a() {

        const v69 = {

            o(a55) {

                const v65 = async (a66, a67) => {

                    return a67;

                };

                return 11;

            },

        };

        function f100(a101, a102) {

            function f103() {

                class C105 extends Array {

                }

                function f106(a107, a108) {

                    return BigUint64Array;

                }

                return f103;

            }

            return 65536;

        }

    }

    toString() {

    }

    m(a111) {

        function f112(a113, a114) {

            function f115(a116) {

                return a116;

            }

            return v9;

        }

        const v117 = {};

    }

}

gc();

function F120() {

    if (!new.target) { throw 'must be called with new'; }

}

class C122 extends F120 {

    static #p(a124) {

        function f125(a126, a127, a128, a129) {

            function f130(a131) {

                return a131;

            }

            return a126;

        }

    }

}

const v140 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0B,

    0x02, 0x60, 0x01, 0x7E, 0x01, 0x6F, 0x60, 0x02, 0x7C, 0x7F,

    0x00, 0x02, 0x19, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

    0x74, 0x73, 0x0D, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

    0x30, 0x5F, 0x76, 0x31, 0x31, 0x38, 0x00, 0x00, 0x03, 0x02,

    0x01, 0x01, 0x04, 0x01, 0x00, 0x05, 0x03, 0x01, 0x04, 0x07,

    0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00,

    0x01, 0x09, 0x01, 0x00, 0x0A, 0x25, 0x01, 0x23, 0x04, 0x01,

    0x7E, 0x01, 0x6F, 0x01, 0x7E, 0x01, 0x7B, 0x42, 0x86, 0x01,

    0x21, 0x02, 0x20, 0x02, 0x10, 0x00, 0x21, 0x03, 0x42, 0xEA,

    0xB7, 0x19, 0x21, 0x04, 0x20, 0x04, 0xFD, 0x04, 0x00, 0x05,

    0x21, 0x05, 0x0B,

])),

{ imports: {

    import_0_v118: gc,

} });

const v141 = v140.exports;

try { v141.w0(64, 1449137348); } catch (e) {}

v141.w0();