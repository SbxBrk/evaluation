
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

class C1 {

    5 = v0;

    static m() {

    }

    static o() {

        super.f **= v0();

    }

}

new C1();

const v6 = new C1();

const v7 = new C1();

v7[5] = v7;

function f8() {

    return v6;

}

function f9() {

    return v6;

}

f9.d = f9;

const v12 = new Uint8ClampedArray(4096);

const v13 = v12?.constructor;

try { new v13(f8, v7, f9); } catch (e) {}

BigUint64Array.BYTES_PER_ELEMENT;

const v18 = new BigUint64Array(9);

try { v18.entries(); } catch (e) {}

const v22 = new Uint32Array(2);

function F24() {

    if (!new.target) { throw 'must be called with new'; }

    const v26 = this.constructor;

    try { new v26(v26, v12, C1); } catch (e) {}

}

const v28 = new F24();

class C29 {

    o(a31, a32) {

        super.e = undefined;

    }

    static [v28];

}

try { C29.toString(v22, v28, C29); } catch (e) {}

const v35 = new Int32Array(v7);

const v36 = [,,,,,];

function f37() {

}

const v38 = new f37();

try { v38.constructor(v6); } catch (e) {}

v38.constructor(f37, v38, v38);

let v41 = -1.7976931348623157e+308;

v41--;

const v86 = {

    toString(a44, a45, a46, a47) {

        const v48 = this.flags;

        function f49(a50, a51, a52, a53) {

            const v55 = new Uint8Array(C29, 9);

            function f56(a57, a58, a59, a60) {

                return a60;

            }

            f56(v55, v48);

            for (let v62 = 0; v62 < 10; v62++) {

                const v68 = {

                    toString(a64, a65, a66, a67) {

                    },

                };

                v68.toString(undefined, undefined, undefined);

                const v73 = {

                    [v62](a71, a72) {

                        return v55;

                    },

                };

                function f74(a75, a76, a77) {

                    -4294967295 <= -4294967295;

                    return f74;

                }

                f74();

                v36 + v62;

            }

            ({ ...this }).testRunner.quit(Uint8Array, a47);

            return f49;

        }

        return f49();

    },

};

let v87 = 0;

while ((() => {

        const v89 = v87 < 30271;

        v35.f = 536870887;

        return v89;

    })()) {

    v87++;

}

v86.toString();