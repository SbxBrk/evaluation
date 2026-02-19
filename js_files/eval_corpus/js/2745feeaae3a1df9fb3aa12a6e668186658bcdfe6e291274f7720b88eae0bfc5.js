
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-2n % -2n;

function f7(a8, a9, a10, a11) {

    a8 % a8;

    try { a9.sup(); } catch (e) {}

    a11 * a11;

    const v31 = {

        __proto__: "h",

        g: a9,

        set h(a16) {

            async function* f17(a18, a19, a20, a21) {

                const v22 = %WasmArray();

                const v24 = Symbol.asyncDispose;

                const v26 = {

                    [v24]() {

                        return Symbol;

                    },

                };

                await using v27 = v26;

                yield await a16;

                return a16;

            }

            f17(5n, "K72d", "h", 4294967295n);

        },

    };

    return v31;

}

try { f7("h", -2n, -2n, "K72d"); } catch (e) {}

const v34 = f7(5n, "p", f7(5n, "K72d", "p", -2n), -2n);

const v35 = f7(-2n, "p", "h", 4294967295n);

const t29 = "string";

t29[1] = "string";

const v38 = ("unscopables")?.split;

try { new v38("unscopables", v35); } catch (e) {}

try { ("boolean").search(5n); } catch (e) {}

"undefined" == "undefined";

-788.5659481938803 % -788.5659481938803;

class C47 {

    static {

        ("undefined").matchAll(this);

        [f7,f7,f7];

        const v51 = [v35,v35,v35,v35,v35];

        v51[1] = v51;

        const v52 = [v34,v34,v34,v34,v34];

        try { v52.toString(); } catch (e) {}

    }

}