
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Uint8ClampedArray(6, 6, 6);

function F8(a10, a11) {

    if (!new.target) { throw 'must be called with new'; }

    const v12 = `

        let v13;

        try { v13 = ("undefined").search(a11); } catch (e) {}

        v5[v13] = v13;

    `;

    eval(v12);

    const v16 = this.constructor;

    try { new v16(); } catch (e) {}

}

new F8();