
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}

function f4(a5, a6) {

    for (let v7 in C3) {

        let v8 = --v7;

        [,v7,...v8] = a6;

        try {

            ("4294967297").trim();

        } catch(e10) {

        }

        v8 | Math;

        class C12 {

        }

        let v13 = 1.407589758841233e+307;

        const v17 = { maxByteLength: 268435456 };

        const v19 = new ArrayBuffer(512, v17);

        new DataView(v19, DataView, v8);

        class C22 extends WeakSet {

        }

        const v23 = new C22();

        function f24(a25, a26, a27) {

            Proxy(C12);

            v23[6] = v23;

            v13 = 10;

        }

        Math.asinh(a5);

        Math.sqrt(a5);

        -0.0 && -28019;

        const v36 = f24();

        C22 = v8;

        a6[a6] += 4096;

        v17 | 65536;

        f24(f24, v36);

        const v41 = gc(a5);

        function F42(a44, a45, a46) {

            if (!new.target) { throw 'must be called with new'; }

            this.c = v41;

        }

        f4();

    }

    return a6;

}

new Worker(f4, { type: "function" });