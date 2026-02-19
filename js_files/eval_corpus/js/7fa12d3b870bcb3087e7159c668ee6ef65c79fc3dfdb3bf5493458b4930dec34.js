
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4];

let v1 = -2.0;

function f3(a4, a5) {

    async function* f6(a7, a8, a9) {

        v1 <<= a5;

        let [] = a8;

        await 9007199254740992n;

        yield v0;

        return a8;

    }

    f6();

    return v1;

}

new Worker(f3, { type: "function" });