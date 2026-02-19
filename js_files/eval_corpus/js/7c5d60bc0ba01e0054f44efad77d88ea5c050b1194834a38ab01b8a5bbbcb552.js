
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {

    if (!new.target) { throw 'must be called with new'; }

    this.a = a3;

    this.h = a3;

    this.a = a3;

    this.g = a3;

}

function f5(a6, a7, a8) {

    const v18 = {

        ...F1,

        5: a7,

        m(a10, a11, a12) {

            let v13 = 0;

            for (let i = 0; i < 5; i++) {

                v13 < 0;

                Map[2802877710] = a10;

                function f16() {

                    return v13;

                }

                v13++;

            }

            return this;

        },

    };

    return v18;

}

const v19 = f5(F1, F1, Map);

const v20 = f5(Map, F1, Map);

f5(Map, v19, v20);

const v22 = [5.0,-3.2768578788399623,9.676660366354276e+307,-5.0,0.3211966357638052,0.7603320987122528];

Uint8ClampedArray.b = v20;

const v26 = [-1000000000000.0,-1000000000.0,1e-15,-891566.8019425407,1.0,0.11443528487529742,1000000000.0,38380.73319759313,-2.220446049250313e-16];

let v27;

try { v27 = v26.toReversed(); } catch (e) {}

[0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];

function f29() {

    function f31(a32) {

    }

    const v33 = [4,-61572,9,1957989437,1073741824,128,-2];

    function f34(a35, a36) {

        a36?.[a35];

    }

    v33.toString = f34;

    try { v33(); } catch (e) {}

    Uint8ClampedArray.b = "boolean";

    v22[v33];

    const v43 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;

    v43.toString();

    v43.length = v43;

    const v45 = v43.call(4294967296);

    v45.toLocaleString();

    try { v45.toPrecision(); } catch (e) {}

    delete v43[128];

    v27[8] = f31;

    const v49 = [4294967296,4294967296];

    const v57 = {

        valueOf(a51) {

            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 127 });

            for (let v54 = 0; v54 < 5; v54++) {

                v54 << v54;

                "toSorted" ?? "toSorted";

            }

            %VerifyType(v49);

        },

    };

    v57.valueOf();

    function f59(a60, a61) {

    }

    const v63 = Date.UTC();

    v63 / v63;

    for (let v65 = 0; v65 < 5; v65++) {

        const v66 = v33[v65];

        v66 / v66;

        const v68 = /Aa|bc/mdi;

        v68.test(v68);

        const v70 = v68.constructor;

        v70.e = v70;

        class C72 extends WeakMap {

        }

        const v73 = [v66,-163530867,v66];

        v73[1] = v73;

    }

}

f29();

f29();

%OptimizeMaglevOnNextCall(f29);

f29();