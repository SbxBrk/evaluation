
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    return f2;

}

class C3 {

}

function f4(a5, a6) {

    function f7(a8, a9) {

        const v10 = {

            h: C3,

            5: a8,

            [-46101n]: a8,

            __proto__: f2,

            c: C3,

        };

        try { v10(); } catch (e) {}

    }

    function f12() {

        const v15 = new SharedArrayBuffer(512);

        const v17 = new DataView(v15);

        v17.setInt16();

        return f12;

    }

    function f20(a21) {

        let v22;

        try { v22 = f2(); } catch (e) {}

        v22.name;

        function* f24(a25, a26, a27) {

            let v28 = 4294967295;

            v28 / 7899;

            --v28;

            return a25(null);

        }

        return f24(f2, C3, f12);

    }

    this.onmessage = f20;

    return a6;

}

new Worker(f4, { type: "function" });