
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return { c: null, type: -4.671966345529839e+307 };

}

const v4 = f1();

const v5 = f1();

class C6 {

    9 = v4;

    [f1] = v5;

}

const v7 = new C6();

function f8(a9, a10) {

    function f11(a12, a13) {

        const v14 = {};

        try { v14(); } catch (e) {}

    }

    function f17(a18) {

        let v19;

        try { v19 = f1(); } catch (e) {}

        v19.name;

        function* f22(a23, a24, a25) {

            yield* "localeCompare";

        }

        f22();

        f22();

        f1();

        function f29(a30) {

        }

        class C31 {

            static {

                try { this(); } catch (e) {}

                try { this(); } catch (e) {}

                function f35() {

                    return f35;

                }

                function f36(a37) {

                    return C31;

                }

                try { f36(f29); } catch (e) {}

                let v39;

                try { v39 = f36.bind(); } catch (e) {}

                try { v39(); } catch (e) {}

            }

        }

        try { C31.toString(); } catch (e) {}

    }

    this.onmessage = f17;

    class C42 {

    }

    function f43(a44, a45, a46) {

        class C48 extends Date {

        }

    }

}

const v51 = [v7];

new Worker(f8, { arguments: v51, type: "function" });