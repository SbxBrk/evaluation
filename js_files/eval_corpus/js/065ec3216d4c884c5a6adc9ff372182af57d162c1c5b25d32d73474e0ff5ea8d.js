
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {

    const v14 = {

        g: "STdM",

        256: "string",

        __proto__: "string",

        m(a7, a8) {

            try { a5.m(); } catch (e) {}

            function f10() {

                return constructor(constructor, a8, a8);

            }

            f10();

            %OptimizeMaglevOnNextCall(f10);

            return this;

        },

        f: "string",

        536870889: a4,

        4: a5,

        a: "toString",

        536870888: a4,

        d: "STdM",

        c: a5,

    };

    return v14;

}

const v15 = f3("STdM", "STdM");

const v16 = f3("STdM", "STdM");

f3("toString", "toString");

const v18 = [v15];

[["STdM",v16,v16],v15,v18,"string"];

let v21 = undefined;

function f22() {

    const v23 = [511777241];

    v23[4] = v23;

    for (let v24 = 0; v24 < 5; v24++) {

        const v25 = v23[v24];

        const v26 = v21--;

        class C27 {

        }

        %OptimizeFunctionOnNextCall(gc);

        for (let v29 = 0; v29 < 5; v29++) {

        }

        v26 - v26;

        -v25;

    }

}

f22();

const v38 = [BigInt64Array,-5.0,true];

new Worker(f22, { arguments: v38, type: "function" });

f22();

new Date();

const v45 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));

let {"exports":v46,} = v45;

try { v46(v46, v46, v45, 687n); } catch (e) {}

%OptimizeMaglevOnNextCall(f22);

f22();