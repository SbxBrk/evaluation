
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array();

new Int8Array();

const v7 = /qh8h/vs;

let v12 = new WebAssembly.Global({ value: "f32", mutable: false }, 4.0);

function f13() {

    function f15(a16) {

        class C18 {

        }

        new C18(NaN);

        class C24 {

            123;

        }

        C24.b = C24;

        const v25 = { [-8.667501055480269]: "1073741823", 2147483649: -8.667501055480269, f: -8.667501055480269, b: -8.667501055480269 };

        Int8Array();

        function f31() {

        }

        function f32(a33, a34, a35, a36) {

        }

        f32();

        f31();

        f31();

        [f32,f31,...BigInt64Array] = f31;

        const v40 = Uint32Array();

        v40[69] = v40;

        Date.length = Date;

        ([536870888,697999288,4,-16,1000,6,127]).reduceRight();

        const v45 = {};

        class C46 {

        }

        C46.prototype = C46;

        for (let v47 = 0; v47 < 5; v47++) {

            const v49 = "p" + v47;

            v49 == v49;

            C46[v49] = v47;

        }

        2147483648n === 2147483648n;

        function f53(a54, a55, a56) {

        }

        f53.arguments = f53;

        f53();

        const v58 = /()7/dvsgi;

        v58.h = v58;

        4294967295n - 4294967295n;

        ([536870912,1979792005,-1024]).concat();

        const v64 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];

        const v65 = [-58284,14,-1073741824,7947,-1,255];

        class C66 {

            2981 = v64;

            static 9 = v65;

        }

        C66.name = C66;

        let v67 = 0;

        for (let i = 0; i < 5; i++) {

            9 != 9;

            v67 < 9;

            try { v65.flat(C66, v64, 4294967295n); } catch (e) {}

            let v72 = 36;

            v72++;

            function F74(a76, a77, a78) {

                if (!new.target) { throw 'must be called with new'; }

            }

            new F74();

            F74();

            v67++;

        }

        v58[9] += 8;

        [-12,127,-9007199254740992,1000,19700,-256,0,17757];

        new WeakMap();

        class C84 {

        }

        class C85 extends C84 {

        }

        const t73 = C85.apply;

        t73();

        Math.cos();

        class C90 {

        }

    }

    this.onmessage = f15;

}

const v93 = { type: "function" };

Object.defineProperty(v93, "flushDenormals", { writable: true, configurable: true, value: v7 });

new Worker(f13, v93);