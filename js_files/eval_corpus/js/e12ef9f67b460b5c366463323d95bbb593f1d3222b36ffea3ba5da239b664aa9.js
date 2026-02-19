
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.b = 4294967296;

}

const v3 = new F0();

const v4 = new F0();

const v5 = new F0();

class C6 extends F0 {

    static m(a8, a9) {

        for (let v10 = 0; v10 < 32; v10++) {

            v4["p" + v10] = v10;

        }

        return v5;

    }

    get e() {

        const v14 = super[this];

        try {

            super.toReversed(v4, this, v3, v14, v5);

        } catch(e16) {

        }

        return v3;

    }

}

new C6();

const v18 = new C6();

v18.b = v18;

new C6();

try { new Date(F0, C6, F0, F0, v5, v18, F0); } catch (e) {}

try { Date.now(); } catch (e) {}

const v23 = new Date();

let v24;

try { v24 = v23.valueOf(); } catch (e) {}

v24--;

const v26 = /a\S/dvy;

v26.b = v26;

/(x)(x)(x)\3*HaWi*/mvsy;

const v28 = /(AdY)/mugiy;

v28.e = v28;

v28.dotAll = v28;

const v29 = [-2147483647,4294967295,-2];

const v30 = [-9007199254740992,-9223372036854775808];

[-128,1073741824,4294967295,0,2147483647,268435441];

-5;

14 >> 14;

let v36 = -65536;

v36++;

v36 == v36;

[1381411019,-14,-365477145,45594];

const v40 = [256,128,2147483647,34517,256];

try { v40.findLastIndex(v40); } catch (e) {}

v40[2] = v40;

v40[4] = v40;

const v42 = [1024,9];

let v43;

try { v43 = v42.keys(); } catch (e) {}

let v44;

try { v44 = v43.next(); } catch (e) {}

v44.d = v44;

let v45;

try { v45 = v42.unshift(v40); } catch (e) {}

v45 >>> v45;

function f47() {

    return v30;

}

const v48 = f47.prototype;

try { v48.constructor(); } catch (e) {}

const v50 = f47?.constructor;

try { new v50(Date); } catch (e) {}

let v52;

try { v52 = new v50(5); } catch (e) {}

const v53 = v52?.constructor;

try { new v53(v28); } catch (e) {}

let v55;

try { v55 = v52(); } catch (e) {}

v55 ?? v55;

const v57 = v52.arguments;

const v58 = v57 ?? v57;

v58 ?? v58;

f47.b = f47;

class C60 extends f47 {

    valueOf(a62, a63, a64) {

        const v66 = Symbol.iterator;

        const v75 = {

            [v66]() {

                let v68 = 10;

                const v74 = {

                    next() {

                        v68--;

                        const v72 = v68 == 0;

                        return { done: v72, value: v68 };

                    },

                };

                return v74;

            },

        };

        return v29;

    }

}

C60.length;

C60.prototype = C60;

try { new C60(); } catch (e) {}

C60.e = C60;

new C60();

const v79 = new C60();

v79[1];

const v81 = new C60();

try { v81.some(C60); } catch (e) {}

const v83 = v81[1];

-v83;

let v85 = v83 - v83;

v85--;

const v88 = this?.URIError;

try { new v88(v57); } catch (e) {}

const v90 = this?.readline;

try { v90.toString(); } catch (e) {}

v90.length = v90;

let v92;

try { v92 = new v90(); } catch (e) {}

try { v92.constructor(); } catch (e) {}

try { v92.constructor(); } catch (e) {}

let v95;

try { v95 = this.readline(); } catch (e) {}

const v96 = v95 ?? v95;

v96 ?? v96;

const v98 = v95 ?? v95;

v98 ?? v98;

const v100 = this.console;

try { v100.dir(); } catch (e) {}

let v102;

try { v102 = v100.profileEnd(); } catch (e) {}

v102 ?? v102;

const v104 = v102 ?? v102;

v104 ?? v104;

let v106;

try { v106 = v100.profile(); } catch (e) {}

v106 ?? v106;

const v108 = v106 ?? v106;

v108 ?? v108;

const v110 = v106 ?? v106;

const v111 = v110 ?? v110;

v111 ?? v111;

Uint8ClampedArray.g = Uint8ClampedArray;

const v115 = new Uint8ClampedArray(1000);

try { v115.join(v43); } catch (e) {}

function f117(a118, a119, a120) {

    a118 ?? a118;

    a120 ?? a120;

    for (let v123 = 0; v123 < 500; v123++) {

        v123++;

        v115[180] -= v123;

    }

}

f117();

f117();

%OptimizeFunctionOnNextCall(f117);

const v127 = f117();

v127 ?? v127;

const v129 = v100.profileEnd();

v129 ?? v129;

v129 ?? v129;

const v132 = v129 ?? v129;

const v133 = v132 ?? v132;

v133 ?? v133;

const v135 = v133 ?? v133;

const v136 = v135 ?? v135;

v136 ?? v136;