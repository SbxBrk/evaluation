
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v7 = `

        function F8(a10, a11, a12, a13) {

            if (!new.target) { throw 'must be called with new'; }

            const v14 = this.__lookupGetter__;

            try { v14(); } catch (e) {}

            a13 ?? a13;

            try { this.hasOwnProperty(); } catch (e) {}

            try { a10.match(Float32Array); } catch (e) {}

            a10.charCodeAt();

        }

        const v20 = F8(v7, F8, v7);

        try { v20.constructor(8, Uint8ClampedArray, Uint8ClampedArray, v20); } catch (e) {}

        /\u{12345}\u{23456}/dvi;

    `;

}

new Worker(f0, { type: "function" });